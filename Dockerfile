FROM nginxinc/nginx-unprivileged:1.27-alpine

COPY --chmod=644 nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=644 index.html site-routes.js /usr/share/nginx/html/

EXPOSE 8080
