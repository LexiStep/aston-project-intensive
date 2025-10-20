import type { ComponentType, FC } from "react";

interface WithLoadingProps {
  isLoading: boolean;
}

function withLoading<T extends object>(
  WrappedComponent: ComponentType<T>
): FC<T & WithLoadingProps> {
  return function WithLoading({ isLoading, ...props }: WithLoadingProps & T) {
    if (isLoading) {
      return <div>Загрузка...</div>;
    }
    return <WrappedComponent {...(props as T)} />;
  };
}

export default withLoading;
