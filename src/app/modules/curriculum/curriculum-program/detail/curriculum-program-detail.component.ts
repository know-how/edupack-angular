import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTreeModule, MatTreeFlatDataSource, MatTreeFlattener } from '@angular/material/tree';
import { FlatTreeControl } from '@angular/cdk/tree';
import { BreadcrumbComponent } from '../../../../core/layout/breadcrumb/breadcrumb.component';
import { CurriculumProgramService } from '../../services/curriculum-program/curriculum-program.service';
import { CurriculumProgramInterface } from '../../interfaces/curriculum-program-interface';

// Node for the structure tree
interface StructureNode {
    name: string;
    type: 'Year' | 'Semester' | 'Course';
    children?: StructureNode[];
}

interface FlatNode {
    expandable: boolean;
    name: string;
    level: number;
    type: 'Year' | 'Semester' | 'Course';
}

@Component({
    selector: 'app-curriculum-program-detail',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatTreeModule, BreadcrumbComponent],
    templateUrl: './curriculum-program-detail.component.html',
    styleUrls: ['./curriculum-program-detail.component.scss']
})
export class CurriculumProgramDetailComponent implements OnInit {

    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private service = inject(CurriculumProgramService);

    programId: number | null = null;
    program: CurriculumProgramInterface | null = null;

    // Tree Configuration
    private _transformer = (node: StructureNode, level: number) => {
        return {
            expandable: !!node.children && node.children.length > 0,
            name: node.name,
            level: level,
            type: node.type
        };
    };

    treeControl = new FlatTreeControl<FlatNode>(
        node => node.level,
        node => node.expandable,
    );

    treeFlattener = new MatTreeFlattener(
        this._transformer,
        node => node.level,
        node => node.expandable,
        node => node.children,
    );

    dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

    ngOnInit(): void {
        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.programId = +id;
                this.loadProgram(this.programId);
                this.loadStructure(this.programId);
            }
        });
    }

    loadProgram(id: number) {
        this.service.findById(id).subscribe(data => this.program = data);
    }

    loadStructure(id: number) {
        this.service.getCourses(id).subscribe({
            next: courses => {
                this.dataSource.data = [
                    {
                        name: this.program?.name || 'Program courses',
                        type: 'Year',
                        children: (courses || []).map(course => ({
                            name: `${course.code}: ${course.title}`,
                            type: 'Course' as const
                        }))
                    }
                ];
                this.treeControl.expandAll();
            },
            error: () => {
                this.dataSource.data = [];
            }
        });
    }

    hasChild = (_: number, node: FlatNode) => node.expandable;

    goBack() {
        this.router.navigate(['/curriculum/curriculum-program']);
    }
}
