import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { BehaviorSubject, catchError, finalize, of, Subject, takeUntil, tap } from 'rxjs';
import { Services } from '../services/services';
import { cart } from '../model/model.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit , OnDestroy{
  public getToDoListServ = inject(Services);
  public toDoData: cart[] | undefined;
  public hasError: boolean = false;
  public subscriptions: any[] = [];
  public name$: BehaviorSubject<string> = new BehaviorSubject('');
  public destroy$ = new Subject();

  ngOnInit() {
    this.getToDoListServ
      .getAllProducts()
      .pipe(
        takeUntil(this.destroy$),
        tap((data) => {
          this.toDoData = data as unknown as cart[];
        }),
        catchError(() => {
          this.hasError = true;
          return of('error');
        }),
        finalize(() => {
          console.log('final');
        })
      )
      .subscribe();
  }
  ngOnDestroy(): void {
    this.destroy$.next;
    this.destroy$.complete();
  }

}
