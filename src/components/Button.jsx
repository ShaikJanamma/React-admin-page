import React, { useState } from 'react';

export const Button = ({ onClick, children, fetchMock }) => {
  const [data, setData] = useState(null);

  const handleClick = async () => {
    if (onClick) onClick();
    if (fetchMock) {
      const result = await fetchMock();
      setData(result);
    }
  };

  return (
    <div>
      <button onClick={handleClick}>{children}</button>
      {data && <div data-testid="fetch-result">{data}</div>}
    </div>
  );
};

export default Button;
