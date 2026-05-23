export interface ProjectImage {
  id: string;
  url: string;
  order: number | null;
  projectId: string;
  createdAt: string | Date;
}

export interface TechStack {
  id: string;
  name: string;
  image: string | null;
  createdAt: string | Date;
}

export interface Project {
  id: string;
  title: string;
  position: string;
  startDate: string;
  endDate: string | null;
  desc: string | null;
  jobDescs: string[];
  images?: ProjectImage[];
  sourceCode: string | null;
  liveUrl: string | null;
  techStacks?: TechStack[];
}
