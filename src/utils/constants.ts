export const TEST_CASES = {
  working: {
    encrypted: 'U2FsdGVkX19cUSwTWe+zKJk4Pg9oaKG3LwnoViu/sPPHKAFuwtEltq9iAanVA5lp',
    decrypted: 'SAL-002202512160001',
    description: 'Working POS value from Table T70'
  },
  failing: {
    encrypted: 'U2FsdGVkX1+ehZ5KlHjKcBY/u2oQ88v6YQlVeEqFT0g=',
    decrypted: null,
    description: 'Failing POS value from Table T06 (invalid encryption)'
  },
  menuType: {
    encrypted: 'U2FsdGVkX1/PohTfbmi5u1tylIYUWE4YgA/iQGipgzI=',
    decrypted: 'Value Set',
    description: 'Working menu_type parameter'
  },
  testURL: 'https://cafe-jubilant-solutiondetails.evolut.com.sg/?option=com_qrcode&task=order.QRCode&table_no=T70&outlet=MILENIA%20WALK&QRCode=1B1D34A0653A0A2AC1B9BA9A4F5BBBA17535D1EC&no_of_pax=1&register_name=POS02&menu_type=U2FsdGVkX1/PohTfbmi5u1tylIYUWE4YgA/iQGipgzI=&pos_sales_no=U2FsdGVkX19cUSwTWe+zKJk4Pg9oaKG3LwnoViu/sPPHKAFuwtEltq9iAanVA5lp'
};