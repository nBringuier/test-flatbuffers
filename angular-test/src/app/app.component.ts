import { Component, inject } from '@angular/core';
import { MessageService } from './message.service';
import { CommonModule } from '@angular/common';
import { MessageT } from 'message-ts/lib/example';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  messageService = inject(MessageService);

  async ngOnInit() {
    await this.messageService.fetchMessage();
  }

  async onClick() {
    const message = this.messageService.message();

    await this.messageService.sendMessage(new MessageT(
      BigInt(Math.floor(Math.random() * 1000)),
      message?.author,
      this.messageService.message()?.text,
      this.messageService.message()?.tags ?? [],
      BigInt(0)
    ));
  }
}