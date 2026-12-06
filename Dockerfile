FROM nginxinc/nginx-unprivileged:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY . /usr/share/nginx/html

RUN chmod 755 /etc/nginx /etc/nginx/conf.d \
    && chmod 644 /etc/nginx/conf.d/default.conf

EXPOSE 8080
