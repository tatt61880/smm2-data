all: node_modules/.package-lock.json
	npm run eslint

.PHONY: all

node_modules/.package-lock.json: package.json package-lock.json
	npm ci
