import { By } from '@angular/platform-browser';
import { RouterTestingModule } from '@angular/router/testing';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { NO_ERRORS_SCHEMA, SecurityContext } from '@angular/core';
import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { DataTableDirective, DataTablesModule } from '@stherrienaspnet/angular-datatables';
import { MarkdownModule, SANITIZE } from 'ngx-markdown';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { AppRoutingModule } from '../app.routing';
import { FormsModule } from '@angular/forms';
import { RerenderComponent } from './rerender.component';


let fixture: ComponentFixture<RerenderComponent>, component: null| RerenderComponent = null;

describe('RerenderComponent', () => {
  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
    declarations: [
        BaseDemoComponent,
        RerenderComponent,
        DataTableDirective
    ],
    schemas: [NO_ERRORS_SCHEMA],
    imports: [AppRoutingModule,
        RouterTestingModule,
        DataTablesModule,
        MarkdownModule.forRoot({
            sanitize: { provide: SANITIZE, useValue: SecurityContext.NONE }
        }),
        FormsModule],
    providers: [provideHttpClient(withXhr(), withInterceptorsFromDi())]
}).createComponent(RerenderComponent);

    component = fixture.componentInstance;

    fixture.detectChanges(); // initial binding
  });

  it('should create the app', waitForAsync(() => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  }));

  it('should have title "Rerender"', waitForAsync(() => {
    const app = fixture.debugElement.componentInstance as RerenderComponent;
    expect(app.pageTitle).toBe('Rerender');
  }));

  it('should recreate table when Rerender is clicked', async () => {
    const app = fixture.componentInstance as RerenderComponent;
    await fixture.whenStable();

    const rerenderSpy = spyOn(app, 'rerender' as any);

    const triggerBtns = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const triggerBtn = triggerBtns.find(e => e.textContent?.includes('Rerender')) as HTMLButtonElement;

    triggerBtn.click();
    triggerBtn.dispatchEvent(new Event('click'));

    expect(rerenderSpy).toHaveBeenCalled();
  });

  it('should replace the DataTable instance when rerendering', async () => {
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const directive = query.injector.get(DataTableDirective);
    const firstInstance = await directive.dtInstance;
    const triggerBtns = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const triggerBtn = triggerBtns.find(e => e.textContent?.includes('Rerender')) as HTMLButtonElement;

    triggerBtn.click();
    await fixture.whenStable();

    const nextInstance = await directive.dtInstance;
    expect(nextInstance).not.toBe(firstInstance);
    expect(nextInstance.rows().count()).toBeGreaterThan(0);
  });

});
