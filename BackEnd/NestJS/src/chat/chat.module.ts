import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { DatabaseModule } from '../database/database.module';
import { AuthModule } from '../auth/auth.module';
import { ItineraryRevisionService } from './itinerary-revision.service';
import {
  RevisionRequestLimiter,
  RevisionRateLimitInterceptor,
} from './revision-request-limits';

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [ChatController],
  providers: [
    ChatService,
    ItineraryRevisionService,
    {
      provide: RevisionRequestLimiter,
      useFactory: () => new RevisionRequestLimiter(),
    },
    RevisionRateLimitInterceptor,
  ],
  exports: [ChatService],
})
export class ChatModule {}
