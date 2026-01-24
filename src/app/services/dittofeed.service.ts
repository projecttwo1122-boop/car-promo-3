import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';
import { DittofeedSdk, BaseTrackData, TrackData } from '@dittofeed/sdk-web';

@Injectable({ providedIn: 'root' })
export class DittofeedService {
  private isBrowser: boolean;
  private initialized = false;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  /**
   * Инициализация Dittofeed SDK
   * Должна быть вызвана один раз при старте приложения
   */
  async initialize(): Promise<void> {
    if (!this.isBrowser || this.initialized) {
      return;
    }

    const apiUrl = environment.DITTOFEED_API_URL;
    const apiKey = environment.DITTOFEED_API_KEY;

    if (!apiUrl || !apiKey) {
      console.warn('Dittofeed: API URL or API Key not configured. Dittofeed tracking disabled.');
      return;
    }

    try {
      const writeKey = apiKey.startsWith('Basic ') ? apiKey : `Basic ${apiKey}`;

      await DittofeedSdk.init({
        writeKey: writeKey,
        host: apiUrl,
      });
      this.initialized = true;
      console.log('Dittofeed initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Dittofeed:', error);
    }
  }

  /**
   * Идентифицировать пользователя в Dittofeed
   */
  identify(userId: string, traits?: Record<string, any>): void {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      DittofeedSdk.identify({
        userId: userId,
        traits: traits || {},
      });
    } catch (error) {
      console.error('Dittofeed identify error:', error);
    }
  }

  /**
   * Отправить событие в Dittofeed
   */
  track(event: string, properties?: Record<string, any>, userId?: string): void {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      if (userId) {
        const trackData: TrackData = {
          userId: userId,
          event: event,
          properties: properties || {},
        };
        DittofeedSdk.track(trackData);
      } else {
        const trackData: BaseTrackData = {
          event: event,
          properties: properties || {},
        };
        DittofeedSdk.track(trackData);
      }
    } catch (error) {
      console.error('Dittofeed track error:', error);
    }
  }

  /**
   * Идентифицировать пользователя и отправить событие
   */
  identifyAndTrack(
    userId: string,
    event: string,
    traits?: Record<string, any>,
    properties?: Record<string, any>
  ): void {
    this.identify(userId, traits);
    this.track(event, properties, userId);
  }

  /**
   * Сбросить anonymous ID (для logout)
   */
  reset(): void {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      DittofeedSdk.resetAnonymousId();
    } catch (error) {
      console.error('Dittofeed reset error:', error);
    }
  }

  /**
   * Принудительно отправить все накопленные события
   */
  async flush(): Promise<void> {
    if (!this.isBrowser || !this.initialized) {
      return;
    }

    try {
      await DittofeedSdk.flush();
    } catch (error) {
      console.error('Dittofeed flush error:', error);
    }
  }
}
