import { RouterTestingModule } from '@angular/router/testing';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { NO_ERRORS_SCHEMA, SecurityContext } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DataTableDirective, DataTablesModule } from '@stherrienaspnet/angular-datatables';
import { MarkdownModule, SANITIZE } from 'ngx-markdown';
import { AppRoutingModule } from '../app.routing';
import { BaseDemoComponent } from '../base-demo/base-demo.component';
import { SelectExtensionComponent } from './select-extension.component';

describe('SelectExtensionComponent', () => {
  let fixture: ComponentFixture<SelectExtensionComponent>;

  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      declarations: [
        BaseDemoComponent,
        SelectExtensionComponent,
        DataTableDirective
      ],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [
        AppRoutingModule,
        RouterTestingModule,
        DataTablesModule,
        MarkdownModule.forRoot({
          sanitize: { provide: SANITIZE, useValue: SecurityContext.NONE }
        })
      ],
      providers: [provideHttpClient(withXhr(), withInterceptorsFromDi())]
    }).createComponent(SelectExtensionComponent);

    fixture.detectChanges();
  });

  it('should select a table row when it is clicked', async () => {
    await fixture.whenStable();

    const query = fixture.debugElement.query(By.directive(DataTableDirective));
    const directive = query.injector.get(DataTableDirective);
    const instance = await directive.dtInstance;
    const cell = fixture.nativeElement.querySelector('tbody td') as HTMLTableCellElement;
    const row = cell.parentElement as HTMLTableRowElement;
    const rowData = instance.row(row).data();

    cell.click();
    await fixture.whenStable();

    expect(instance.rows({ selected: true }).data().toArray()).toEqual([rowData]);
  });
});
