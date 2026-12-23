import type { RoomModule } from '../packages/room-runtime/types';
// Personal rooms live in the git-ignored demos/private/<id>/index.ts and export `room`.
const personal = Object.values(import.meta.glob<{ room: RoomModule }>('./private/*/index.ts', { eager: true })).map(m => m.room);
export const ROOMS: RoomModule[] = [...personal, {id:'office-v4', label:'Wes’s office', build:async () => (await import('./office-v4')).officeV4.build()}];
export const roomById = (id:string|null) => ROOMS.find(r=>r.id===id) ?? ROOMS[0];
export type {BuiltRoom, RoomModule} from '../packages/room-runtime/types';
