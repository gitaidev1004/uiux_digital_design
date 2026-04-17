/**
 * Button.tsx — React TypeScript 컴포넌트
 * 교재 Chapter 7.3.5 — Dev Mode React 코드 추출 예시
 *
 * Figma Dev Mode → Code 탭 → React 선택 시 생성되는 형식
 * + 실제 사용을 위한 추가 구현 포함
 *
 * 사용 방법:
 *   import { Button } from './Button';
 *   <Button variant="primary" size="lg" onClick={handleClick}>민원 신청하기</Button>
 */

import React, { forwardRef } from 'react';
import './button.css';

// ============================================
// 타입 정의
// ============================================

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'cta' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 스타일 변형 */
  variant?: ButtonVariant;
  /** 버튼 크기 */
  size?: ButtonSize;
  /** 로딩 상태 (스피너 표시, 클릭 방지) */
  isLoading?: boolean;
  /** 전체 너비 사용 여부 */
  fullWidth?: boolean;
  /** 좌측 아이콘 */
  leftIcon?: React.ReactNode;
  /** 우측 아이콘 */
  rightIcon?: React.ReactNode;
  /** 아이콘만 있는 버튼 */
  iconOnly?: boolean;
  /** 접근성: 아이콘 버튼일 때 aria-label 필수 */
  'aria-label'?: string;
}

// ============================================
// Button 컴포넌트
// ============================================

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      iconOnly = false,
      children,
      className = '',
      disabled,
      type = 'button',
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading;

    const classNames = [
      'btn',
      `btn--${variant}`,
      `btn--${size}`,
      isLoading   ? 'btn--loading'    : '',
      fullWidth   ? 'btn--full-width' : '',
      iconOnly    ? 'btn--icon-only'  : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        type={type}
        className={classNames}
        disabled={isDisabled}
        aria-busy={isLoading}
        aria-disabled={isDisabled}
        {...rest}
      >
        {/* 로딩 스피너 */}
        {isLoading && (
          <span className="btn__spinner" role="status" aria-hidden="true" />
        )}

        {/* 좌측 아이콘 */}
        {!isLoading && leftIcon && (
          <span className="btn__icon btn__icon--left" aria-hidden="true">
            {leftIcon}
          </span>
        )}

        {/* 텍스트 */}
        {children && (
          <span className="btn__text">{children}</span>
        )}

        {/* 우측 아이콘 */}
        {!isLoading && rightIcon && (
          <span className="btn__icon btn__icon--right" aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

// ============================================
// ButtonGroup 컴포넌트
// ============================================

interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const ButtonGroup: React.FC<ButtonGroupProps> = ({ children, className = '' }) => {
  return (
    <div className={`btn-group ${className}`}>
      {children}
    </div>
  );
};

// ============================================
// 사용 예시 (개발 참고용)
// ============================================

/**
 * @example 기본 사용
 * <Button>기본 버튼</Button>
 *
 * @example Variant 사용
 * <Button variant="primary">민원 신청</Button>
 * <Button variant="secondary">취소</Button>
 * <Button variant="ghost">더 보기</Button>
 * <Button variant="danger">삭제</Button>
 * <Button variant="cta">서비스 시작하기</Button>
 * <Button variant="link">자세히 보기</Button>
 *
 * @example Size 사용
 * <Button size="sm">소형</Button>
 * <Button size="md">중형</Button>
 * <Button size="lg">대형</Button>
 *
 * @example 로딩 상태
 * <Button isLoading>처리 중...</Button>
 *
 * @example 비활성화
 * <Button disabled>비활성화</Button>
 *
 * @example 아이콘 포함
 * <Button leftIcon={<SearchIcon />}>검색</Button>
 * <Button rightIcon={<ArrowRightIcon />}>다음</Button>
 *
 * @example 전체 너비
 * <Button fullWidth>로그인</Button>
 *
 * @example ButtonGroup
 * <ButtonGroup>
 *   <Button variant="secondary">이전</Button>
 *   <Button variant="primary">다음</Button>
 * </ButtonGroup>
 *
 * @example 아이콘 전용 (접근성 주의)
 * <Button iconOnly aria-label="검색">
 *   <SearchIcon />
 * </Button>
 */

export default Button;
