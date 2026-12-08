import { FieldTree } from "@angular/forms/signals";
import { computed } from "@angular/core";


export function visibleError(field : FieldTree<unknown>){
    return computed(() => {
    const state = field()
    return state.touched() && state.invalid() ? state.errors()[0] : null;
    }
)
}