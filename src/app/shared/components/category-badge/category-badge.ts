import { Component, computed, input } from '@angular/core';
import { TaskCategory } from '../../interfaces/task.interface';
import { getCategoryLabel } from '../../utils/utils.task';

/** Colored badge with the task category. */
@Component({
  selector: 'app-category-badge',
  imports: [],
  templateUrl: './category-badge.html',
  styleUrl: './category-badge.scss',
})
export class CategoryBadge {
  category = input.required<TaskCategory>();
  size = input<'small' | 'large'>('small');

  label = computed(() => getCategoryLabel(this.category()));
}
