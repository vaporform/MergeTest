function merge_helper(arr1: number[], arr2: number[]): number[] {
    // We can implement a basic merge sort function, since both arrays are sorted already.
    let pos1 = 0; let pos2 = 0; let respos = 0;
    let result: number[] = new Array(arr1.length + arr2.length);
    while (pos1 < arr1.length && pos2 < arr2.length){
        if (arr1[pos1] <= arr2[pos2]){
            result[respos] = arr1[pos1]; pos1 += 1;
        }
        else{
            result[respos] = arr2[pos2]; pos2 += 1;
        }
        respos += 1;
    }
    // After all of those, remaining elements from other array will be copied to the
    // result...
    if (pos1 == arr1.length){
        for (let j=pos2; j < arr2.length; j++){
            result[respos] = arr2[j];
            respos += 1;
        }
    }
    else{
        for (let i=pos1; i < arr1.length; i++){
            result[respos] = arr1[i];
            respos += 1;
        }
    }
    return result;
}

export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    /* Input: collection_1 -> array that is sorted from min(0) to max
              collection_2 -> array that is sorted from min(0) to max
              collection_3 -> array that is sorted from max to min(0)
     Output: A sorted array, that is ordered by ascending.
    */
    let first = merge_helper(collection_1, collection_2);
    let result = merge_helper(first, collection_3.reverse());
    return result;
}

/*
console.log(merge([0,1],[2,3,4,5,9],[8,7,6,5]));
let a = merge_helper([0,1],[2,3,4,5,9]);
console.log(a, "Length is: ", a.length );
let b = merge_helper(a,[8,7,6,5]);
console.log(b, "Length is: ", b.length );
let aa = merge_helper([0,1,7,8],[2,3,4,5,9]);
console.log(aa, "Length is: ", aa.length );
*/