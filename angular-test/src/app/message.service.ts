import { Injectable, signal } from '@angular/core';
import * as flatbuffers from 'flatbuffers';
import { Message, MessageT } from 'message-ts/lib/example';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private apiUrl = 'http://localhost:8080/message';
  
  message = signal<MessageT | null>(null);
  loading = signal(false);

  async fetchMessage(): Promise<void> {
    this.loading.set(true);

    try {
        const response = await fetch(this.apiUrl, {
            method: 'GET',
            headers: { 'Accept': 'application/octet-stream' }
        });
        
        if (!response.ok) throw new Error(`HTTP error : ${response.status}`);

        const buffer = await response.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        const message = Message.getRootAsMessage(new flatbuffers.ByteBuffer(bytes)).unpack();
        this.message.set(message);
    } catch (err: any) {
        console.error(err);
    } finally {
        this.loading.set(false);
    }
  }

  async sendMessage(msg: MessageT) {
    const builder = new flatbuffers.Builder(1024);
    builder.finish(msg.pack(builder));
    console.log(msg.id);

    await fetch(this.apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/octet-stream' },
        body: builder.asUint8Array()
    });
  }
}
