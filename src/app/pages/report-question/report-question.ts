import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuestionCard } from '../../components/question-card/question-card';
import { TextArea } from '../../ui/text-area/text-area';
import { Button } from '../../ui/button/button';

@Component({
  selector: 'app-report-question',
  imports: [RouterLink, QuestionCard, TextArea, Button],
  templateUrl: './report-question.html',
  styleUrl: './report-question.scss'
})
export class ReportQuestion {

}
