export const useAnimationRange = (index, element, noOfItems) => {
    const offset = (index, height) => height * index;

    const range = (index, element, noOfItems) => {
        const total = noOfItems + 5;
        const data = Array.from({ length: total });
        const inputRange = data.map((_, i) => offset(index + (i - noOfItems - 1), element));
        const scaleRange = data.map((_, i) => i >= total - 2 ? 0 : i === 0 ? 0 : i < 2 ? 0.8 : 1);
        const translateYRange = data.map((_, i) => i >= total - 3 ? element : 0)
        return { inputRange, scaleRange, translateYRange };
    }

    return { ...range(index, element, noOfItems), offset, range, };
}