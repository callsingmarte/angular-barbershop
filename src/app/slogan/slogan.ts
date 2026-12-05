import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import CircleType from 'circletype';
@Component({
  imports: [],
  standalone: true,
  selector: 'app-slogan',
  styleUrl: './slogan.scss',
  templateUrl: './slogan.html',
})

export class Slogan {
 @Input() width : number = 325;
 moto :string = $localize`Cut · Beard · Style`
  @ViewChild('simple_arc') simpleArc!: ElementRef<HTMLDivElement>;

  ngAfterViewInit(): void {
    const el = this.simpleArc.nativeElement;
    const circleType = new CircleType(el);
    circleType.radius(300);
    circleType.refresh();
  }
  


}



