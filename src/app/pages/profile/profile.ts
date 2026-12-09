import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeading } from '../../ui/page-heading/page-heading';
import { Panel } from '../../ui/panel/panel';
import { Avatar } from '../../ui/avatar/avatar';
import { StatCard } from '../../ui/stat-card/stat-card';
import { FormField } from '../../ui/form-field/form-field';
import { Button } from '../../ui/button/button';
import { ConfirmDialog } from '../../ui/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-profile',
  imports: [RouterLink, PageHeading, Panel, Avatar, StatCard, FormField, Button, ConfirmDialog],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {

}
