package com.example.rest;

import example.Message;
import example.MessageT;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.nio.ByteBuffer;
import java.util.List;

@RestController
public class MessageController {
    MessageT message;

    public MessageController() {
        super();
        
        message = new MessageT();
        message.setId(0);
        message.setAuthor("Alice");
        message.setText("Bonjour depuis un service REST FlatBuffers !");
        message.setTags(List.of("rest", "example", "flatbuffers").toArray(new String[0]));
    }

    @GetMapping(
        value = "/message",
        produces = MediaType.APPLICATION_OCTET_STREAM_VALUE
    )
    public ResponseEntity<byte[]> getMessage() {
        message.setId(message.getId() + 1);
        message.setCreatedAt(System.currentTimeMillis() / 1000L);
        return ResponseEntity.ok(message.serializeToBinary());
    }

    @PostMapping(
        value = "/message",
        consumes = MediaType.APPLICATION_OCTET_STREAM_VALUE
    )
    public void postMessage(@RequestBody byte[] payload) {
        ByteBuffer bb = ByteBuffer.wrap(payload);
        message = Message.getRootAsMessage(bb).unpack();
        System.out.println(message.getId());
    }
}
