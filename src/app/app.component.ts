import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'td-form-1-loan';

  @ViewChild('loanform') loanform!:NgForm

  onSubmit(){
    if(this.loanform.invalid){
      this.loanform.control.markAllAsTouched()
    }else{
      this.loanform.reset()
    }
  }
}
