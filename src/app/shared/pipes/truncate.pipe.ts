import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 40, suffix = '…'): string {
    const text = (value ?? '').trim();
    if (!text) return '';
    return text.length > limit ? text.slice(0, limit).trimEnd() + suffix : text;
  }
}
