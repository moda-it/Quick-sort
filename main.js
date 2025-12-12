function partition(arr, low, high) {
  let pivot = arr[high]; // choose last element as pivot
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]]; // swap
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]; // place pivot correctly
  return i + 1;
}

function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    let pi = partition(arr, low, high);

    quickSort(arr, low, pi - 1); // left side
    quickSort(arr, pi + 1, high); // right side
  }
  return arr;
}
