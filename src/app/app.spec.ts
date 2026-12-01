import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { provideI18n } from './core/i18n/i18n.providers';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        provideI18n(),
      ],
    }).compileComponents();
  });

  /** Creates the app and answers the translation request so the app can stabilise. */
  async function render(dictionary: object = {}): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne('i18n/ka.json').flush(dictionary);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the header, main landmark and footer', async () => {
    const el = await render();

    expect(el.querySelector('header')).toBeTruthy();
    expect(el.querySelector('main#main-content')).toBeTruthy();
    expect(el.querySelector('footer')).toBeTruthy();
  });

  it('renders the main navigation', async () => {
    const el = await render();
    const nav = el.querySelector('nav[aria-label]');

    expect(nav?.querySelectorAll('li').length).toBeGreaterThan(0);
  });

  it('renders translated text once the dictionary loads', async () => {
    const el = await render({ header: { register: 'რეგისტრაცია' } });
    const register = el.querySelector('a[href="/register"]');

    expect(register?.textContent?.trim()).toBe('რეგისტრაცია');
  });
});
