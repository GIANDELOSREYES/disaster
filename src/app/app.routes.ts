import { Routes } from '@angular/router';
import {EvacuationCenterComponent} from './evacuation-center/evacuation-center.component';
import {IncidentReportComponent} from './incident-report/incident-report.component';
import {ReliefDistributionComponent} from './relief-distribution/relief-distribution.component';
import { Component } from '@angular/core';  


export const routes: Routes = [
    {path:'evacuation', component: EvacuationCenterComponent},
    {path:'incident', component: IncidentReportComponent},
    {path:'relief', component: ReliefDistributionComponent},
    { path: '', redirectTo: '/incident', pathMatch: 'full' }
];
