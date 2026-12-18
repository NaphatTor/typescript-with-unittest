export function merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[] {
  const result: number[] = [];
  // arr 1 กับ 3 อ่านจากต้น ส่วน arr 2 อ่านจากท้ายเพราะเรียงจากมากไปน้อย
  let first = 0;
  let second = collection_2.length - 1;
  let third = 0;

  const totalLength = collection_1.length + collection_2.length + collection_3.length;
  while (result.length < totalLength) {
    // arr ไหนหมดแล้วให้ใช้ Infinity จะได้ไม่ถูกเลือก
    const a = collection_1[first] ?? Infinity;
    const b = collection_2[second] ?? Infinity;
    const c = collection_3[third] ?? Infinity;

    // เอาค่าน้อยสุด แล้วขยับ index ของ arr นั้น
    if (a <= b && a <= c) {
      result.push(a);
      first++;
    } else if (b <= c) {
      result.push(b);
      second--;
    } else {
      result.push(c);
      third++;
    }
  }

  return result;
}
