import { Component } from '@angular/core';
import { materialModules } from '../meterial';
import {inject} from '@angular/core';
import {FormBuilder, Validators, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import {LiveAnnouncer} from '@angular/cdk/a11y';
import {ChangeDetectionStrategy,  signal} from '@angular/core';
import {FormControl,} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatChipInputEvent, MatChipsModule} from '@angular/material/chips';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [materialModules,FormsModule,MatDatepickerModule,CommonModule],
  providers: [provideNativeDateAdapter(),DatePipe],
  templateUrl: './apply.html',
  styleUrl: './apply.css',
   changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Apply {
 
    private _formBuilder = inject(FormBuilder);

  personalFormGroup = this._formBuilder.group({
    name: ['', Validators.required],
    fathername: ['', Validators.required],
    email: ['', Validators.required,],
    phone: ['', [Validators.required, Validators.pattern('^\\+?[0-9]{10,15}$')]],
    // gender: ['', Validators.required],
    dob: ['', Validators.required],
    address: ['', Validators.required],
    city: ['', Validators.required],
    pincode: ['', [Validators.required, Validators.pattern('^[0-9]{5,6}$')]],
    state: ['', Validators.required],
    country: ['', Validators.required],


  });
  educationalFormGroup = this._formBuilder.group({
    pgdegree: [''],
    startdate: [''],
    enddate: [''],
    ctype: [''],
    institution: [''],
    totmark_pg: [''],
    mark_pg: [''],

    ugdegree: ['', Validators.required],
    startdate_ug: ['', Validators.required],
    enddate_ug: ['', Validators.required],
    ctype_ug: ['', Validators.required],
    institution_ug: ['', Validators.required],
    totmark_ug: ['', Validators.required],
    mark_ug: ['', Validators.required],

    sclname10:['', Validators.required],
    board10:['', Validators.required],
    batch10:['', Validators.required],
    yop10:['', Validators.required],
    totmark_scl10:['', Validators.required],
    mark_scl10:['', Validators.required],

    sclname12:['',Validators.required],
    board12:['', Validators.required],
    batch12:['', Validators.required],
    yop12:['', Validators.required],
    totmark_scl12:['', Validators.required],
    mark_scl12:['', Validators.required],



  });
  readonly keywords = signal(['angular', 'html', 'css', 'javascript']);
  readonly skills = new FormControl(['']);

  announcer = inject(LiveAnnouncer);

  removeKeyword(keyword: string) {
    this.keywords.update(keywords => {
      const index = keywords.indexOf(keyword);
      if (index < 0) {
        return keywords;
      }

      keywords.splice(index, 1);
      this.announcer.announce(`removed ${keyword}`);
      return [...keywords];
    });
  }

  add(event: MatChipInputEvent): void {
    const value = (event.value || '').trim();

    // Add our keyword
    if (value) {
      this.keywords.update(keywords => [...keywords, value]);
    }

    // Clear the input value
    event.chipInput!.clear();
  }
  skillFormGroup= this._formBuilder.group({
    skills: [[''], Validators.required],
    projects:[['']],
    pro_desc:[],
    years:[''],
    com_name:[''],
    current_ctc:[''],
    expected_ctc:['',Validators.required]
  });
   uploadFormGroup = this._formBuilder.group({
    resume: [null, Validators.required],
    photo: [null, Validators.required]

  });

  isLinear = false;
  onResumeSelected(event: any) {
  const file = event.target.files[0];
  console.log('Resume:', file);
}

onPhotoSelected(event: any) {
  const file = event.target.files[0];
  console.log('Photo:', file);
}
allData: any = null;

finishForm() {
  this.allData = {
    personal: this.personalFormGroup.value,
    education: this.educationalFormGroup.value,
    skills: this.skillFormGroup.value,
    upload: this.uploadFormGroup.value
  };
}

}
