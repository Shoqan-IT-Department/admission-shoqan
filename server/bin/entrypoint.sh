#!/bin/sh
set -eu

exec node node_modules/@strapi/strapi/bin/strapi.js start
