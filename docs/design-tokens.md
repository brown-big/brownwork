# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.
>
> **Source:** Figma "멜론 디자인시스템 Brown" (`get_variable_defs`, 2026-05-11)

## 네이밍 규칙

- Figma `/` → CSS `-`
- Figma 공백 → CSS `-`
- Figma `%` → 제거 (예: `White 90%` → `white-90`)
- Primitive: `--primitive-{palette}-{shade}` (예: `--primitive-primary-500`)
- Semantic: `--color-{category}-{name}` (예: `--color-text-accent`)

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 아래 테이블에서 찾아서 `var(--color-*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그

---

## 1. Primitive — Primary (Melon Green)

| Figma 변수명 | CSS Property            | 값      |
| ------------ | ----------------------- | ------- |
| Primary/900  | --primitive-primary-900 | #003d12 |
| Primary/800  | --primitive-primary-800 | #005c1c |
| Primary/700  | --primitive-primary-700 | #007a26 |
| Primary/600  | --primitive-primary-600 | #009930 |
| Primary/500  | --primitive-primary-500 | #00cd3c |
| Primary/400  | --primitive-primary-400 | #33d966 |
| Primary/300  | --primitive-primary-300 | #66e690 |
| Primary/200  | --primitive-primary-200 | #99f2ba |
| Primary/100  | --primitive-primary-100 | #ccfae5 |
| Primary/50   | --primitive-primary-50  | #e5fdf2 |

## 2. Primitive — Grey

| Figma 변수명 | CSS Property         | 값      |
| ------------ | -------------------- | ------- |
| Grey/900     | --primitive-grey-900 | #1a1a1a |
| Grey/800     | --primitive-grey-800 | #333333 |
| Grey/700     | --primitive-grey-700 | #505050 |
| Grey/600     | --primitive-grey-600 | #666666 |
| Grey/500     | --primitive-grey-500 | #888888 |
| Grey/400     | --primitive-grey-400 | #999999 |
| Grey/300     | --primitive-grey-300 | #bbbbbb |
| Grey/200     | --primitive-grey-200 | #dddddd |
| Grey/100     | --primitive-grey-100 | #f2f2f2 |
| Grey/50      | --primitive-grey-50  | #f9f9f9 |

## 3. Primitive — Red

| Figma 변수명 | CSS Property        | 값      |
| ------------ | ------------------- | ------- |
| Red/900      | --primitive-red-900 | #4d0008 |
| Red/800      | --primitive-red-800 | #801020 |
| Red/700      | --primitive-red-700 | #aa2535 |
| Red/600      | --primitive-red-600 | #d94c5e |
| Red/500      | --primitive-red-500 | #ff9295 |
| Red/400      | --primitive-red-400 | #ffa8ab |
| Red/300      | --primitive-red-300 | #ffbfc1 |
| Red/200      | --primitive-red-200 | #ffd5d6 |
| Red/100      | --primitive-red-100 | #ffeaeb |
| Red/50       | --primitive-red-50  | #fff5f5 |

## 4. Primitive — Green

| Figma 변수명 | CSS Property          | 값      |
| ------------ | --------------------- | ------- |
| Green/900    | --primitive-green-900 | #1c2707 |
| Green/800    | --primitive-green-800 | #374d0d |
| Green/700    | --primitive-green-700 | #537414 |
| Green/600    | --primitive-green-600 | #6e9a1a |
| Green/500    | --primitive-green-500 | #8ac121 |
| Green/400    | --primitive-green-400 | #9cca42 |
| Green/300    | --primitive-green-300 | #add464 |
| Green/200    | --primitive-green-200 | #c4e090 |
| Green/100    | --primitive-green-100 | #e2efc7 |
| Green/50     | --primitive-green-50  | #f3f9e9 |

## 5. Primitive — Blue

| Figma 변수명 | CSS Property         | 값      |
| ------------ | -------------------- | ------- |
| Blue/900     | --primitive-blue-900 | #001a33 |
| Blue/800     | --primitive-blue-800 | #003a6b |
| Blue/700     | --primitive-blue-700 | #0058b3 |
| Blue/600     | --primitive-blue-600 | #0078d7 |
| Blue/500     | --primitive-blue-500 | #00a1f1 |
| Blue/400     | --primitive-blue-400 | #33b5e5 |
| Blue/300     | --primitive-blue-300 | #66c9e8 |
| Blue/200     | --primitive-blue-200 | #99e6f2 |
| Blue/100     | --primitive-blue-100 | #ccf0ff |
| Blue/50      | --primitive-blue-50  | #e6f7ff |

## 6. Primitive — Yellow

| Figma 변수명 | CSS Property           | 값      |
| ------------ | ---------------------- | ------- |
| Yellow/900   | --primitive-yellow-900 | #3a2a00 |
| Yellow/800   | --primitive-yellow-800 | #6b4a00 |
| Yellow/700   | --primitive-yellow-700 | #a65a00 |
| Yellow/600   | --primitive-yellow-600 | #d97700 |
| Yellow/500   | --primitive-yellow-500 | #f2c94c |
| Yellow/400   | --primitive-yellow-400 | #f7d96b |
| Yellow/300   | --primitive-yellow-300 | #fbe88b |
| Yellow/200   | --primitive-yellow-200 | #fde9a8 |
| Yellow/100   | --primitive-yellow-100 | #ffe7b8 |
| Yellow/50    | --primitive-yellow-50  | #fff7d6 |

## 7. Primitive — White / Black (알파)

| Figma 변수명     | CSS Property          | 값        |
| ---------------- | --------------------- | --------- |
| White/White 100% | --primitive-white-100 | #ffffff   |
| White/White 90%  | --primitive-white-90  | #ffffffe5 |
| White/White 80%  | --primitive-white-80  | #ffffffcc |
| White/White 70%  | --primitive-white-70  | #ffffffb2 |
| White/White 60%  | --primitive-white-60  | #ffffff99 |
| White/White 50%  | --primitive-white-50  | #ffffff80 |
| White/White 40%  | --primitive-white-40  | #ffffff66 |
| White/White 30%  | --primitive-white-30  | #ffffff4d |
| White/White 20%  | --primitive-white-20  | #ffffff33 |
| White/White 10%  | --primitive-white-10  | #ffffff1a |
| Black/Black 100% | --primitive-black-100 | #000000   |
| Black/Black 90%  | --primitive-black-90  | #000000e5 |
| Black/Black 80%  | --primitive-black-80  | #000000cc |
| Black/Black 70%  | --primitive-black-70  | #000000b2 |
| Black/Black 60%  | --primitive-black-60  | #00000099 |
| Black/Black 50%  | --primitive-black-50  | #00000080 |
| Black/Black 40%  | --primitive-black-40  | #00000066 |
| Black/Black 30%  | --primitive-black-30  | #0000004d |
| Black/Black 20%  | --primitive-black-20  | #00000033 |
| Black/Black 10%  | --primitive-black-10  | #0000001a |

## 8. Primitive — General

| Figma 변수명 | CSS Property            | 값      |
| ------------ | ----------------------- | ------- |
| General/900  | --primitive-general-900 | #131927 |

---

## 9. Semantic — Text

| Figma 변수명             | CSS Property                     | 참조 Primitive          | 값        |
| ------------------------ | -------------------------------- | ----------------------- | --------- |
| Text/primary-black       | --color-text-primary-black       | --primitive-black-100   | #000000   |
| Text/primary-white       | --color-text-primary-white       | --primitive-white-100   | #ffffff   |
| Text/secondary-dark-grey | --color-text-secondary-dark-grey | --primitive-grey-700    | #505050   |
| Text/grey                | --color-text-grey                | --primitive-grey-600    | #666666   |
| Text/light-grey          | --color-text-light-grey          | --primitive-grey-300    | #bbbbbb   |
| Text/disabled            | --color-text-disabled            | --primitive-grey-400    | #999999   |
| Text/accent              | --color-text-accent              | --primitive-primary-500 | #00cd3c   |
| Text/secondary           | --color-text-secondary           | --primitive-green-500   | #8ac121   |
| Text/secondary-white     | --color-text-secondary-white     | --primitive-white-20    | #ffffff33 |
| Text/success             | --color-text-success             | --primitive-primary-500 | #00cd3c   |
| Text/info                | --color-text-info                | --primitive-blue-500    | #00a1f1   |
| Text/text-info           | --color-text-text-info           | --primitive-blue-600    | #0078d7   |
| Text/warning             | --color-text-warning             | --primitive-yellow-500  | #f2c94c   |
| Text/error               | --color-text-error               | --primitive-red-500     | #ff9295   |
| Text/rank-up             | --color-text-rank-up             | --primitive-red-600     | #d94c5e   |
| Text/rank-down           | --color-text-rank-down           | --primitive-blue-600    | #0078d7   |

## 10. Semantic — Icon

| Figma 변수명    | CSS Property            | 참조 Primitive          | 값      |
| --------------- | ----------------------- | ----------------------- | ------- |
| Icon/white      | --color-icon-white      | --primitive-white-100   | #ffffff |
| Icon/black      | --color-icon-black      | --primitive-black-100   | #000000 |
| Icon/accent     | --color-icon-accent     | --primitive-primary-500 | #00cd3c |
| Icon/grey       | --color-icon-grey       | --primitive-grey-600    | #666666 |
| Icon/light-grey | --color-icon-light-grey | --primitive-grey-300    | #bbbbbb |
| Icon/disabled   | --color-icon-disabled   | --primitive-grey-400    | #999999 |
| Icon/secondary  | --color-icon-secondary  | --primitive-green-500   | #8ac121 |
| Icon/success    | --color-icon-success    | --primitive-primary-500 | #00cd3c |
| Icon/info       | --color-icon-info       | --primitive-blue-500    | #00a1f1 |
| Icon/warning    | --color-icon-warning    | --primitive-yellow-500  | #f2c94c |
| Icon/error      | --color-icon-error      | --primitive-red-500     | #ff9295 |

## 11. Semantic — Surface

| Figma 변수명       | CSS Property               | 참조 Primitive          | 값      |
| ------------------ | -------------------------- | ----------------------- | ------- |
| Surface/white      | --color-surface-white      | --primitive-white-100   | #ffffff |
| Surface/black      | --color-surface-black      | --primitive-black-100   | #000000 |
| Surface/grey       | --color-surface-grey       | --primitive-grey-100    | #f2f2f2 |
| Surface/light grey | --color-surface-light-grey | --primitive-grey-50     | #f9f9f9 |
| Surface/accent     | --color-surface-accent     | --primitive-primary-500 | #00cd3c |
| Surface/active     | --color-surface-active     | --primitive-primary-600 | #009930 |
| Surface/pressed    | --color-surface-pressed    | --primitive-primary-700 | #007a26 |
| Surface/secondary  | --color-surface-secondary  | --primitive-green-500   | #8ac121 |

## 12. Semantic — Border

| Figma 변수명     | CSS Property             | 참조 Primitive          | 값      |
| ---------------- | ------------------------ | ----------------------- | ------- |
| Border/default   | --color-border-default   | --primitive-grey-200    | #dddddd |
| Border/divider   | --color-border-divider   | --primitive-grey-100    | #f2f2f2 |
| Border/accent    | --color-border-accent    | --primitive-primary-500 | #00cd3c |
| Border/focused   | --color-border-focused   | --primitive-primary-800 | #005c1c |
| Border/secondary | --color-border-secondary | --primitive-green-500   | #8ac121 |
| Border/grey      | --color-border-grey      | --primitive-grey-600    | #666666 |
| Border/disabled  | --color-border-disabled  | --primitive-grey-400    | #999999 |

---

## 13. Spacing

| Figma 변수명        | CSS Property  | 값   |
| ------------------- | ------------- | ---- |
| Spacing/spacing-xxs | --spacing-xxs | 4px  |
| Spacing/spacing-xs  | --spacing-xs  | 8px  |
| Spacing/spacing-sm  | --spacing-sm  | 12px |
| Spacing/spacing-md  | --spacing-md  | 16px |
| Spacing/spacing-lg  | --spacing-lg  | 20px |
| Spacing/spacing-xl  | --spacing-xl  | 24px |
| Spacing/spacing-2xl | --spacing-2xl | 32px |
| Spacing/spacing-3xl | --spacing-3xl | 40px |

## 14. Radius

| Figma 변수명       | CSS Property  | 값     |
| ------------------ | ------------- | ------ |
| Radius/radius-none | --radius-none | 0      |
| Radius/radius-xxs  | --radius-xxs  | 2px    |
| Radius/radius-xs   | --radius-xs   | 4px    |
| Radius/radius-sm   | --radius-sm   | 8px    |
| Radius/radius-lg   | --radius-lg   | 16px   |
| Radius/radius-xl   | --radius-xl   | 24px   |
| Radius/radius-full | --radius-full | 9999px |

## 15. Shadow

| Figma 변수명         | CSS Property | 값                     |
| -------------------- | ------------ | ---------------------- |
| Shadow/shadow-small  | --shadow-sm  | 0 2px 4px 0 #0000000d  |
| Shadow/shadow-medium | --shadow-md  | 0 4px 12px 0 #00000014 |
| Shadow/shadow-large  | --shadow-lg  | 0 8px 24px 0 #0000001f |

## 16. Typography

| Figma 변수명       | CSS Property           | 값                       |
| ------------------ | ---------------------- | ------------------------ |
| font family/Font 1 | --font-family-sans     | 'Pretendard', sans-serif |
| font size/10       | --font-size-10         | 0.625rem (10px)          |
| font size/12       | --font-size-12         | 0.75rem (12px)           |
| font size/13       | --font-size-13         | 0.8125rem (13px)         |
| font size/15       | --font-size-15         | 0.9375rem (15px)         |
| font size/17       | --font-size-17         | 1.0625rem (17px)         |
| font weight/400    | --font-weight-regular  | 400                      |
| font weight/600    | --font-weight-semibold | 600                      |
| font weight/700    | --font-weight-bold     | 700                      |
| line height/14     | --line-height-14       | 14px                     |
| line height/16     | --line-height-16       | 16px                     |
| line height/18     | --line-height-18       | 18px                     |
| line height/58     | --line-height-58       | 58px                     |
