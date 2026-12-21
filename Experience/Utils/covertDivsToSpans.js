export default function (element) {
    if (!element) {
        return element;
    }
    element.style.overflow = "hidden";
    // 한글 단어가 중간('데이 / 터를')에서 쪼개지지 않도록 어절 단위로 묶고 어절 사이에 일반 공백을 둔다.
    element.innerHTML = element.innerText
        .trim()
        .split(/\s+/)
        .map((word) => {
            const chars = Array.from(word)
                .map((char) => `<span class="animatedis">${char}</span>`)
                .join("");
            return `<span class="word-unit">${chars}</span>`;
        })
        .join(" ");

    return element;
}
