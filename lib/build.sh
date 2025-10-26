#!/bin/bash

# Clean / check directories
rm -rf java/src/main/java ts/src ts/lib
mkdir -p java/src/main/java ts/src

# Generate and build for Java
flatc --java --gen-object-api -o java/src/main/java schema/message.fbs
pushd java
mvn clean install
popd

# Generate and build for TypeScript
flatc --ts --gen-object-api -o ts/src schema/message.fbs
pushd ts
npm install
npm run build
popd
