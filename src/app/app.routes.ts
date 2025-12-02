import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { LoginForm } from './components/login-form/login-form';
import { NotFound } from './components/not-found/not-found';
import { Services } from './components/services/services';
import { About } from './components/about/about';
import { VideoDetails } from './components/video-details/video-details';
import { ProductItem } from './components/product-item/product-item';
import { ProductItemDetails } from './components/products-item-details/products';
import { UserItemDetails } from './components/user-item-details/user-item-details';

const routes: Routes = [
    {
        path: '',
        component:Home,
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginForm
    },
    {
        path:'about',
        component:About
    },
        {
        path:'services',
        component:Services
    },
    {
        path:"products/:id",
        component:ProductItemDetails
    },
    {
        path:"videos/:id",
        component:VideoDetails
    },
    {
        path:"users/:id",
        component:UserItemDetails
    },
    {
        path:'**',
        component:NotFound
    }
];

export default routes;