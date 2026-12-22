import type { ButtonProps } from "../../types/Globaltypes";
function Button({ title, onClick ,className}: ButtonProps) {
  return (
    <button onClick={onClick} 
    className={`px-6 py-3 rounded-lg transition ${className}`}
    >
      {title}
    </button>
  )
}

export default Button