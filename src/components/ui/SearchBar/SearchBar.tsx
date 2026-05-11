import type { InputHTMLAttributes } from "react";

import { Icon } from "../Icon/Icon";
import "./SearchBar.css";

export interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  /** 입력값 (controlled) */
  value?: string;
  /** placeholder 텍스트 */
  placeholder?: string;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 값 변경 핸들러 */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  /** 지우기 버튼 클릭 핸들러 */
  onClear?: () => void;
  /** 추가 className */
  className?: string;
}

export function SearchBar({
  value,
  placeholder = "검색어를 입력하세요",
  disabled = false,
  onChange,
  onClear,
  className,
  ...rest
}: SearchBarProps) {
  const wrapperClasses = [
    "melon-search-bar",
    disabled ? "melon-search-bar--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const showClear = Boolean(value && value.length > 0 && !disabled);

  return (
    <div className={wrapperClasses}>
      <input
        type="search"
        className="melon-search-bar__input"
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onChange={onChange}
        aria-label={rest["aria-label"] ?? placeholder}
        {...rest}
      />
      {showClear ? (
        <button
          type="button"
          className="melon-search-bar__clear"
          onClick={onClear}
          aria-label="검색어 지우기"
          tabIndex={0}
        >
          <Icon name="close" size="md" color="grey" aria-hidden />
        </button>
      ) : (
        <Icon
          name="search"
          size="md"
          color={disabled ? "disabled" : "accent"}
          aria-hidden
        />
      )}
    </div>
  );
}
