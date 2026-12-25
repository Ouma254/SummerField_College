
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const navigation: NavItem[] = [
  {
    label: 'Home',
    href: '/',
  },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'Our College', href: '/about' },
      { label: 'Vision & Mission', href: '/about#vision' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'All Programmes', href: '/academics' },
      { label: 'ICT & Computing', href: '/academics?department=ict' },
      { label: 'Business Studies', href: '/academics?department=business' },
      { label: 'Professional Development', href: '/academics?department=professional' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions',
  },
  {
    label: 'Student Life',
    href: '/student-life',
  },
  {
    label: 'News & Events',
    href: '/news',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
]
