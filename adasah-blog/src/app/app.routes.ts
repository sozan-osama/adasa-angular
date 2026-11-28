import { Routes } from '@angular/router';
import { AboutUs } from './components/about-us/about-us';
import { Blog } from './components/blog/blog';
import { Home } from './components/home/home';
import { Notfound } from './components/notfound/notfound';


export const routes: Routes = [
     {   path:'',
redirectTo: 'home',
pathMatch:'full',
},

 {   path:'home',
    component : Home,
},
{
    path:'blog',
    component:Blog
}
,
 {   path:'about',
    component : AboutUs,
},
{
    path:'**',
    component: Notfound,
    title: "Error 404",
}


];
