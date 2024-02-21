APP_DIR := ../hello-world
IMAGE   ?= akijakya/hello-world
TAG     ?= $(shell git rev-parse --short HEAD)
PORT    ?= 3000

.DEFAULT_GOAL := help

.PHONY: help install test build run stop clean

help: ## list targets
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "%-10s %s\n", $$1, $$2}'

$(APP_DIR)/node_modules: $(APP_DIR)/package-lock.json
	cd $(APP_DIR) && npm ci
	@touch $@

install: $(APP_DIR)/node_modules ## npm ci, only when the lockfile changed

test: install ## run the tests
	cd $(APP_DIR) && npm test

build: test ## build the docker image
	docker build -t $(IMAGE):$(TAG) -t $(IMAGE):latest $(APP_DIR)

run: build ## run it on $(PORT)
	docker run -d --rm --name hello-world -p $(PORT):3000 $(IMAGE):$(TAG)

stop:
	-docker stop hello-world

clean: stop
	rm -rf $(APP_DIR)/node_modules
	-docker rmi $(IMAGE):$(TAG) $(IMAGE):latest
