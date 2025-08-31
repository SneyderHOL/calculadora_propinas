import type { MenuItemType } from "../types"

type MenuItemPropsType = {
  item: MenuItemType,
  addItem: (item: MenuItemType) => void
}

export default function MenuItem({item, addItem}: MenuItemPropsType) {
  return (
    <>
      <button
        className="border-2 border-teal-400 hover:bg-teal-200 w-full p-3 flex justify-between"
        onClick={() => addItem(item)}
      >
        <p>{item.name}</p>
        <p className="font-black">${item.price}</p>
      </button>
    </>
  )
}
