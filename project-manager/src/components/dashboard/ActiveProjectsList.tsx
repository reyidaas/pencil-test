import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { Progress } from '#/components/ui/progress'
import type { Project } from './types'

function ProjectRow({ name, meta, progress }: Project) {
  return (
    <div className="flex items-center justify-between px-6 py-3">
      <div>
        <p className="text-sm font-medium text-card-foreground">{name}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{meta}</p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <Progress value={progress} className="w-24 h-1.5" />
        <span className="text-xs text-muted-foreground font-medium w-8 text-right">
          {progress}%
        </span>
      </div>
    </div>
  )
}

export function ActiveProjectsList({ projects }: { projects: Project[] }) {
  return (
    <Card className="flex-1 flex flex-col overflow-hidden">
      <CardHeader className="flex-row items-center justify-between border-b border-border pb-4">
        <CardTitle className="text-base">Active Projects</CardTitle>
        <Badge variant="secondary">{projects.length} active</Badge>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto divide-y divide-border p-0">
        {projects.map((project) => (
          <ProjectRow key={project.name} {...project} />
        ))}
      </CardContent>
    </Card>
  )
}
