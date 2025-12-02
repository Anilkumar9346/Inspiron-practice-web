import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class FilterItemsPipe implements PipeTransform {
  transform(items: any[], searchText: string,isSearchClicked:boolean) {
    if(isSearchClicked){
        if (!items || !searchText) return items;
        return items.filter(item =>
          item.title?.toLowerCase().includes(searchText.toLowerCase())
        );
    }
    return items;

  }
}

