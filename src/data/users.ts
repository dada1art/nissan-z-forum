import type { User } from '../types/forum';

/** Demo users. "me" is the viewer (spec section 3.2). */
export const users: User[] = [
  { id: 'me', username: 'You', avatarColor: '#E10600', joinedYear: 2026, garage: ['z34'], isCurrentUser: true },
  { id: 'u-fairlady', username: 'FairladyDan', avatarColor: '#E8B23A', joinedYear: 2011, garage: ['s30'] },
  { id: 'u-zx79', username: 'ZX79Turbo', avatarColor: '#C9A27E', joinedYear: 2014, garage: ['s130'] },
  { id: 'u-shiro', username: 'ShiroSpecial84', avatarColor: '#8E9BAA', joinedYear: 2016, garage: ['z31'] },
  { id: 'u-tt90', username: 'TwinTurbo90', avatarColor: '#3B82F6', joinedYear: 2009, garage: ['z32'] },
  { id: 'u-hr', username: 'HR_Gallery', avatarColor: '#F97316', joinedYear: 2018, garage: ['z33'] },
  { id: 'u-vq37', username: 'VQ37Track', avatarColor: '#A855F7', joinedYear: 2019, garage: ['z34'] },
  { id: 'u-vr30', username: 'VR30Proto', avatarColor: '#E10600', joinedYear: 2023, garage: ['rz34'] },
  { id: 'u-wrench', username: 'GarageWrenchQC', avatarColor: '#2FBF71', joinedYear: 2012, garage: ['s30', 'z32', 'z33'] },
  { id: 'u-nismo', username: 'NismoNorth', avatarColor: '#C8102E', joinedYear: 2020, garage: ['z34', 'rz34'] },
  { id: 'u-drift', username: 'SlidewaysZ', avatarColor: '#3B82F6', joinedYear: 2015, garage: ['z33', 'z34'] },
  { id: 'u-restore', username: 'RustFreeRestorer', avatarColor: '#E8B23A', joinedYear: 2008, garage: ['s30', 's130'] },
];

export const CURRENT_USER_ID = 'me';

export const userById: Record<string, User> = Object.fromEntries(users.map((u) => [u.id, u]));
