# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat

FROM base AS deps
COPY prototype/package*.json ./prototype/
WORKDIR /app/prototype
RUN npm install

FROM deps AS build
COPY prototype/ /app/prototype/
WORKDIR /app/prototype
RUN npm run build

FROM nginx:1.27-alpine AS runtime
COPY infra/docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/prototype/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
