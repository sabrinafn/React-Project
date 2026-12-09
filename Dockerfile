FROM node:24-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN CYPRESS_INSTALL_BINARY=0 npm ci

COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

USER 101
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
