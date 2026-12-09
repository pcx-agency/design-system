import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHeader,
  TableHeading,
  TableRow,
} from "@pcx-agency/design-system/components/table";
import type { ReactNode } from "react";

import { Row } from "./row";
import { Section } from "./section";
import {
  PersonInCell,
  ProgressInCell,
  StateInCell,
  TwoLines,
} from "./table-cells";
import {
  captions,
  columnWords,
  dollars,
  invoicesForTable,
  projectsForTable,
  runningProjects,
  tableKinds,
  teamForTable,
} from "./table-data";
import type { TableKind } from "./table-data";

// The team: the person with the avatar and the role as the heading of the row, the state, the
// day each joined and the day each was last seen.
const TeamTable = function TeamTable() {
  return (
    <Table>
      <TableCaption className="sr-only">{captions.team}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHeading className="w-full">{columnWords.person}</TableHeading>
          <TableHeading>{columnWords.state}</TableHeading>
          <TableHeading>{columnWords.joined}</TableHeading>
          <TableHeading>{columnWords.seen}</TableHeading>
        </TableRow>
      </TableHeader>
      <TableBody>
        {teamForTable.map((member) => (
          <TableRow key={member.person.name}>
            <TableHeading scope="row">
              <PersonInCell person={member.person} line={member.person.role} />
            </TableHeading>
            <TableCell>
              <StateInCell state={member.state} />
            </TableCell>
            <TableCell>{member.joined}</TableCell>
            <TableCell>{member.seen}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

const inAll = invoicesForTable.reduce(
  (sum, invoice) => sum + invoice.amount,
  0,
);

// The invoices: the project as the heading of the row, the day it was sent, its state, then its
// two numbers at the end, the number of the invoice and its amount, with the amount in all in the
// foot, under the amounts.
const InvoicesTable = function InvoicesTable() {
  return (
    <Table>
      <TableCaption className="sr-only">{captions.invoices}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHeading className="w-full">{columnWords.project}</TableHeading>
          <TableHeading>{columnWords.sent}</TableHeading>
          <TableHeading>{columnWords.state}</TableHeading>
          <TableHeading isNumber>{columnWords.invoice}</TableHeading>
          <TableHeading isNumber>{columnWords.amount}</TableHeading>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoicesForTable.map((invoice) => (
          <TableRow key={invoice.number}>
            <TableHeading scope="row">{invoice.project}</TableHeading>
            <TableCell>{invoice.sent}</TableCell>
            <TableCell>
              <StateInCell state={invoice.state} />
            </TableCell>
            <TableCell isNumber>#{invoice.number}</TableCell>
            <TableCell isNumber>{dollars(invoice.amount)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHeading scope="row" colSpan={4}>
            {columnWords.inAll}
          </TableHeading>
          <TableCell isNumber>{dollars(inAll)}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
};

// The projects the team runs, each with the type under its name, its lead, the day it is due,
// and how far it has come, a number at the end.
const ProgressTable = function ProgressTable() {
  return (
    <Table>
      <TableCaption className="sr-only">{captions.progress}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHeading className="w-full">{columnWords.project}</TableHeading>
          <TableHeading>{columnWords.lead}</TableHeading>
          <TableHeading>{columnWords.due}</TableHeading>
          <TableHeading isNumber>{columnWords.progress}</TableHeading>
        </TableRow>
      </TableHeader>
      <TableBody>
        {runningProjects.slice(0, 4).map((project) => (
          <TableRow key={project.key}>
            <TableHeading scope="row">
              <TwoLines name={project.name} line={project.type} />
            </TableHeading>
            <TableCell>
              <PersonInCell person={project.lead} />
            </TableCell>
            <TableCell>{project.due}</TableCell>
            <TableCell isNumber>
              <ProgressInCell project={project.name} value={project.progress} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

// Every fact of the projects, in a table wider than its column at every width, so it scrolls
// inside itself. The column of names stays in place while the rest moves under it.
const WideTable = function WideTable() {
  return (
    <Table className="min-w-256" isStartFixed>
      <TableCaption className="sr-only">{captions.wide}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHeading>{columnWords.project}</TableHeading>
          <TableHeading>{columnWords.type}</TableHeading>
          <TableHeading>{columnWords.lead}</TableHeading>
          <TableHeading>{columnWords.state}</TableHeading>
          <TableHeading>{columnWords.due}</TableHeading>
          <TableHeading isNumber>{columnWords.screens}</TableHeading>
          <TableHeading isNumber>{columnWords.budget}</TableHeading>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projectsForTable.slice(0, 6).map((project) => (
          <TableRow key={project.key}>
            <TableHeading scope="row">{project.name}</TableHeading>
            <TableCell>{project.type}</TableCell>
            <TableCell>
              <PersonInCell person={project.lead} />
            </TableCell>
            <TableCell>
              <StateInCell state={project.state} />
            </TableCell>
            <TableCell>{project.due}</TableCell>
            <TableCell isNumber>{project.screens}</TableCell>
            <TableCell isNumber>{dollars(project.budget)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

const specimens: Record<TableKind["key"], ReactNode> = {
  team: <TeamTable />,
  invoices: <InvoicesTable />,
  progress: <ProgressTable />,
  wide: <WideTable />,
};

// The kinds of tables, each a real table of the tool of the team across the full width of the
// block, with its name, its words and its code under it.
export const TableKinds = function TableKinds() {
  return (
    <Section
      id="kinds"
      title="Kinds"
      text="What a table of the tool holds: people, amounts with their sum, the progress of a project, and more columns than the room has.">
      <ul className="dash-between">
        {tableKinds.map((kind) => (
          <Row
            key={kind.key}
            width="full"
            name={kind.name}
            description={kind.description}
            code={kind.code}>
            <div className="w-full min-w-0">{specimens[kind.key]}</div>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
