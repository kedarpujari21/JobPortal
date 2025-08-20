import { Box, Button, Combobox, Text, useCombobox } from '@mantine/core';
import { useState } from 'react';
import { AdjustmentsAlt } from 'tabler-icons-react';

const opt = [
  'Relevance',
  'Most Recent',
  'Salary(Low to High)',
  'Salary(High to Low)',
];

const Sort=()=> {
  const [selectedItem, setSelectedItem] = useState<string | null>('Relevance');
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const options = opt.map((item) => (
    <Combobox.Option className='!text-xs' value={item} key={item}>
      {item}
    </Combobox.Option>
  ));

  return (
    <>
      <Combobox
        store={combobox}
        width={250}
        position="bottom-start"
        withinPortal={false}
        onOptionSubmit={(val) => {
          setSelectedItem(val);
          combobox.closeDropdown();
        }}
      >
        <Combobox.Target>
          <div onClick={()=>combobox.toggleDropdown()} className='border border-sky-400 flex p-2 rounded-xl items-center text-md gap-1 cursor-pointer'>
            {selectedItem} <AdjustmentsAlt className='text-sky-200 h-5 w-5'/>
          </div>
        </Combobox.Target>

        <Combobox.Dropdown className=''>
          <Combobox.Options>{options}</Combobox.Options>
        </Combobox.Dropdown>
      </Combobox>

    </>
  );
}

export default Sort;