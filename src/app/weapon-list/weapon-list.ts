import {Component, computed, inject, signal} from '@angular/core';
import {WeaponListItem} from '../weapon-list-item/weapon-list-item';
import {WeaponService} from '../services/weapon-service';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {DecimalPipe} from '@angular/common';
import {MatPaginator, PageEvent} from '@angular/material/paginator';
import {httpResource} from '@angular/common/http';
import {Weapon} from '../shared/models/weapon';
import {APP_CONFIG} from '../shared/interface/app-config';

@Component({
  imports: [
    WeaponListItem,
    RouterLinkActive,
    RouterLink,
    DecimalPipe,
    MatPaginator
  ],
  selector: 'app-weapon-list',
  styleUrl: './weapon-list.css',
  templateUrl: './weapon-list.html',
})
export class WeaponList {
  //want service
  private weaponService = inject(WeaponService);

  //want configs
  private config = inject(APP_CONFIG);

  //pagintation?
  pageIndex = signal(0);
  pageSize = signal(50);

  weapons = httpResource<Weapon[]>(() => ({
    url: `${this.config.apiBaseUrl}/weapons`,
    params: {}
  }), { defaultValue: [] });

  total = computed(() => Number(this.weapons.value()));

  onPage(e: PageEvent) {this.pageIndex.set(e.pageIndex); this.pageSize.set(e.pageSize);}

  //want list
  weaponList = this.weaponService.weaponList;

  //special list
  specialWeaponList = this.weaponService.weaponsWithSpecial;

  //also the number of special weapons
  numSpecials = this.weaponService.numSpecials;

  //and all the config stuff because i don't think I can read that directly
  configApi = this.weaponService.configApi;
  configDefaultKind = this.weaponService.configDefaultKind;
}
