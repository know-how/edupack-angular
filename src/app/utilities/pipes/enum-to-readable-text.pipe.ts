import { Pipe, PipeTransform } from '@angular/core';
import {TitleCasePipe} from "@angular/common";

@Pipe({
  name: 'enumToReadableText',
  // If this pipe will be used in a standalone component, set standalone to true.
  standalone: true
})
export class EnumToReadableTextPipe implements PipeTransform {

  // We can inject other pipes, like TitleCasePipe, into our custom pipe.
  constructor(private titleCasePipe: TitleCasePipe) {}

  transform(value: string | null | undefined): string {
    if (!value) {
      return '';
    }

    // 1. Replace all underscores with spaces.
    const withSpaces = value.replace(/_/g, ' ');

    // 2. Use the injected TitleCasePipe to capitalize the words.
    // The `toLowerCase()` is important because TitleCasePipe doesn't work well on all-caps strings.
    const titleCased = this.titleCasePipe.transform(withSpaces.toLowerCase());

    return titleCased;
  }
}
