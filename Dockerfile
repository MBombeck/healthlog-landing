# Stage 1: Build
FROM node:22-alpine AS builder

RUN corepack enable pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# --ignore-scripts skips native-binding builds for sharp and unrs-resolver.
# next.config.ts sets images.unoptimized = true (static export), so sharp's
# runtime is never invoked; unrs-resolver only runs at Next's TypeScript
# compilation step, which the bundled JS fallback handles fine.
RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .
RUN pnpm build

# Stage 2: Serve
FROM nginx:alpine

COPY --from=builder /app/out /usr/share/nginx/html
# Per-page script hashes for the CSP (scripts/csp-hashes.mjs). conf.d is
# included in the http context, where the map has to live.
COPY --from=builder /app/csp-hashes.conf /etc/nginx/conf.d/csp-hashes.conf

# Custom nginx config for SPA.
#
# `/insight/` is a first-party proxy for the Rybbit tracker (script.js,
# track, site/tracking-config): the browser only ever talks to healthlog.dev,
# the CSP stays at 'self' and ad-block host lists do not apply. `resolver` is
# required because proxy_pass uses a variable (re-resolves the Cloudflare IP
# instead of pinning it at startup); `^~` keeps the regex asset location
# (\.js$) from hijacking /insight/script.js. The Cloudflare hop headers
# (CDN-Loop, CF-*) are cleared because healthlog.dev itself sits behind
# Cloudflare and the analytics host is Cloudflare-proxied too - a forwarded
# CDN-Loop header would otherwise be rejected as a proxy loop. The resolver
# is Docker's embedded DNS (127.0.0.11); the host blocks direct queries to
# public resolvers from containers. X-Forwarded-For carries the visitor IP
# from Cloudflare's CF-Connecting-IP (the tunnel's own forwarded chain only
# holds internal addresses) - both as X-Forwarded-For and X-Real-IP, because
# the analytics host's own reverse proxy rewrites X-Real-IP to the last hop
# and Rybbit reads X-Real-IP first. Rybbit uses it for the country/region
# lookup and then hashes it away. The visitor IP is picked with a `map` in
# http context, not with `if` inside the location: an `if` there moves the
# request into its own implicit location, which silently dropped both
# proxy_set_header lines, so every visit was geolocated to this server
# (Nuremberg). Set-Cookie is
# stripped so the analytics host can never set state on the visitor's device.
#
# The `/.well-known/apple-app-site-association` exact-match block runs
# before the generic `/` catch-all so Apple's CDN fetch lands on the
# Next.js-emitted JSON file with the correct `application/json`
# Content-Type. The file has no extension so it would otherwise inherit
# the default `application/octet-stream` and Apple would reject the
# response. The `default_type` override scopes the content type to that
# one path; no other request is affected.
#
# `/video/` holds the intro film, its poster and captions. Each name carries
# a content hash, so they cache like the other assets. nginx has no type for
# vtt, and a caption track served as octet-stream is ignored. The docs site
# plays the same files cross-origin; a plain <video> needs no CORS for that.
# The proxy in front gzips every response it does not find already encoded,
# video included, and Cloudflare cannot answer a range request from a
# gzipped copy; Safari plays nothing without one. "Content-Encoding:
# identity" marks these files as sent as they are, so the proxy leaves them
# alone and the CDN serves byte ranges.
RUN echo 'map $http_cf_connecting_ip $visitor_ip { \
    "" $remote_addr; \
    default $http_cf_connecting_ip; \
} \
server { \
    listen 80; \
    server_name _; \
    root /usr/share/nginx/html; \
    index index.html; \
    absolute_redirect off; \
    \
    add_header X-Content-Type-Options "nosniff" always; \
    add_header Referrer-Policy "strict-origin-when-cross-origin" always; \
    add_header X-Frame-Options "DENY" always; \
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always; \
    add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), interest-cohort=()" always; \
    add_header Content-Security-Policy "default-src '"'"'self'"'"'; img-src '"'"'self'"'"' data:; style-src '"'"'self'"'"' '"'"'unsafe-inline'"'"'; font-src '"'"'self'"'"'; script-src '"'"'self'"'"' $csp_script_hashes; object-src '"'"'none'"'"'; connect-src '"'"'self'"'"'; frame-ancestors '"'"'none'"'"'; base-uri '"'"'self'"'"'; form-action '"'"'self'"'"'" always; \
    \
    location = /.well-known/apple-app-site-association { \
        default_type application/json; \
        add_header Cache-Control "public, max-age=3600"; \
    } \
    \
    location ^~ /insight/ { \
        resolver 127.0.0.11 valid=300s ipv6=off; \
        set $rybbit https://rybbit.bombeck.io; \
        rewrite ^/insight/(.*)$ /api/$1 break; \
        proxy_pass $rybbit; \
        proxy_ssl_server_name on; \
        proxy_ssl_name rybbit.bombeck.io; \
        proxy_set_header Host rybbit.bombeck.io; \
        proxy_set_header X-Forwarded-For $visitor_ip; \
        proxy_set_header X-Real-IP $visitor_ip; \
        proxy_set_header X-Forwarded-Proto https; \
        proxy_set_header CDN-Loop ""; \
        proxy_set_header CF-Connecting-IP ""; \
        proxy_set_header CF-Ray ""; \
        proxy_set_header CF-Visitor ""; \
        proxy_set_header CF-IPCountry ""; \
        proxy_set_header CF-Warp-Tag-Id ""; \
        proxy_pass_request_headers on; \
        proxy_hide_header Set-Cookie; \
        proxy_ignore_headers Set-Cookie; \
        client_max_body_size 1m; \
    } \
    \
    location / { \
        try_files $uri $uri.html $uri/index.html =404; \
    } \
    error_page 404 /404.html; \
    location ~ ^/(.+)/$ { \
        return 301 /$1; \
    } \
    \
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|webp|avif)$ { \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
    } \
    \
    location ^~ /video/ { \
        types { video/mp4 mp4; video/webm webm; image/webp webp; text/vtt vtt; } \
        expires 1y; \
        add_header Cache-Control "public, immutable"; \
        add_header X-Content-Type-Options "nosniff"; \
        add_header Content-Encoding "identity"; \
    } \
    \
    gzip on; \
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml text/javascript image/svg+xml; \
    gzip_min_length 256; \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
