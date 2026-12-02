import { Component } from '@angular/core';
import { Button } from '../../ui/button/button';
import { Panel } from '../../ui/panel/panel';
import { Badge } from '../../ui/badge/badge';
import { TextInput } from '../../ui/text-input/text-input';
import { StatCard } from '../../ui/stat-card/stat-card';
import { GameCard } from '../../components/game-card/game-card';
import { QuestionCard } from '../../components/question-card/question-card';
import { QuestionListItem } from '../../components/question-list-item/question-list-item';
import { PlayerList } from '../../components/player-list/player-list';
import { DrinkScoreboard } from '../../components/drink-scoreboard/drink-scoreboard';
import { WildnessPicker } from '../../components/wildness-picker/wildness-picker';
import { RoomCodeInput } from '../../components/room-code-input/room-code-input';

@Component({
  selector: 'app-home',
  imports: [Button, Panel, Badge, TextInput, StatCard, GameCard, QuestionCard, QuestionListItem, PlayerList, DrinkScoreboard, WildnessPicker, RoomCodeInput],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}