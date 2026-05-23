interface ProjectImage {
  id: string;
  url: string;
  order: number;
  projectId: string;
  createdAt: string | Date;
}

export interface Project {
  id: string;
  title: string;
  position: string;
  startDate: string | Date;
  endDate?: string | Date;
  desc?: string;
  jobDesc?: {
    desc?: string;
  }[];
  images?: ProjectImage[];
  link?: {
    github?: string;
    live?: string;
  };
  techStack?: {
    tech?: string;
  }[];
}
