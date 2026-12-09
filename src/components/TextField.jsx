import { forwardRef } from "react";

// forwardRef: pinapayagan ang parent na ma-access ang <input> sa loob
const TextField = forwardRef(function TextField({ label, ...rest }, ref) {
  return (
    <label>
      {label}
      <input ref={ref} {...rest} />
    </label>
  );
});

export default TextField;