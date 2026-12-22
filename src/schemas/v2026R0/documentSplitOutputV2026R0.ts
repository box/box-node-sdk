import { serializeDocumentSplitPageSelectionItemV2026R0 } from './documentSplitPageSelectionItemV2026R0';
import { deserializeDocumentSplitPageSelectionItemV2026R0 } from './documentSplitPageSelectionItemV2026R0';
import { serializeFileReferenceV2026R0 } from './fileReferenceV2026R0';
import { deserializeFileReferenceV2026R0 } from './fileReferenceV2026R0';
import { serializeDocumentSplitPageRangeV2026R0 } from './documentSplitPageRangeV2026R0';
import { deserializeDocumentSplitPageRangeV2026R0 } from './documentSplitPageRangeV2026R0';
import { serializeDocumentSplitPageSelectionV2026R0 } from './documentSplitPageSelectionV2026R0';
import { deserializeDocumentSplitPageSelectionV2026R0 } from './documentSplitPageSelectionV2026R0';
import { DocumentSplitPageSelectionItemV2026R0 } from './documentSplitPageSelectionItemV2026R0';
import { FileReferenceV2026R0 } from './fileReferenceV2026R0';
import { DocumentSplitPageRangeV2026R0 } from './documentSplitPageRangeV2026R0';
import { DocumentSplitPageSelectionV2026R0 } from './documentSplitPageSelectionV2026R0';
import { BoxSdkError } from '../../box/errors';
import { SerializedData } from '../../serialization/json';
import { sdIsEmpty } from '../../serialization/json';
import { sdIsBoolean } from '../../serialization/json';
import { sdIsNumber } from '../../serialization/json';
import { sdIsString } from '../../serialization/json';
import { sdIsList } from '../../serialization/json';
import { sdIsMap } from '../../serialization/json';
export interface DocumentSplitOutputV2026R0 {
  /**
   * References to the files that were created by the split. */
  readonly generatedFiles?: readonly FileReferenceV2026R0[];
  /**
   * The page ranges that Box produced for a `smart` split created before
   * smart splits reported `page_selection`. Each entry corresponds to one
   * generated file with the inclusive page range `[start, end]`. Omitted for
   * every other split, including newer `smart` splits, which report
   * `page_selection` instead. A `smart` split may report neither field when
   * Box could not produce a complete page selection for it. */
  readonly splitDefinition?: readonly DocumentSplitPageRangeV2026R0[] | null;
  /**
   * The page selection that Box produced for a `smart` split. Each item
   * corresponds to one generated file and lists the page segments assembled
   * into it, in the same shape as `split_input.page_selection`. Omitted or
   * `null` for `manual` and `page_selection` splits, where the
   * caller-supplied input is available in `split_input`. Also omitted for a
   * `smart` split when Box could not produce a complete page selection. */
  readonly pageSelection?: DocumentSplitPageSelectionV2026R0;
  readonly rawData?: SerializedData;
}
export function serializeDocumentSplitOutputV2026R0(
  val: DocumentSplitOutputV2026R0,
): SerializedData {
  return {
    ['generated_files']:
      val.generatedFiles == void 0
        ? val.generatedFiles
        : (val.generatedFiles.map(function (
            item: FileReferenceV2026R0,
          ): SerializedData {
            return serializeFileReferenceV2026R0(item);
          }) as readonly any[]),
    ['split_definition']:
      val.splitDefinition == void 0
        ? val.splitDefinition
        : (val.splitDefinition.map(function (
            item: DocumentSplitPageRangeV2026R0,
          ): SerializedData {
            return serializeDocumentSplitPageRangeV2026R0(item);
          }) as readonly any[]),
    ['page_selection']:
      val.pageSelection == void 0
        ? val.pageSelection
        : serializeDocumentSplitPageSelectionV2026R0(val.pageSelection),
  };
}
export function deserializeDocumentSplitOutputV2026R0(
  val: SerializedData,
): DocumentSplitOutputV2026R0 {
  if (!sdIsMap(val)) {
    throw new BoxSdkError({
      message: 'Expecting a map for "DocumentSplitOutputV2026R0"',
    });
  }
  if (!(val.generated_files == void 0) && !sdIsList(val.generated_files)) {
    throw new BoxSdkError({
      message:
        'Expecting array for "generated_files" of type "DocumentSplitOutputV2026R0"',
    });
  }
  const generatedFiles: undefined | readonly FileReferenceV2026R0[] =
    val.generated_files == void 0
      ? void 0
      : sdIsList(val.generated_files)
        ? (val.generated_files.map(function (
            itm: SerializedData,
          ): FileReferenceV2026R0 {
            return deserializeFileReferenceV2026R0(itm);
          }) as readonly any[])
        : [];
  if (!(val.split_definition == void 0) && !sdIsList(val.split_definition)) {
    throw new BoxSdkError({
      message:
        'Expecting array for "split_definition" of type "DocumentSplitOutputV2026R0"',
    });
  }
  const splitDefinition: undefined | readonly DocumentSplitPageRangeV2026R0[] =
    val.split_definition == void 0
      ? void 0
      : sdIsList(val.split_definition)
        ? (val.split_definition.map(function (
            itm: SerializedData,
          ): DocumentSplitPageRangeV2026R0 {
            return deserializeDocumentSplitPageRangeV2026R0(itm);
          }) as readonly any[])
        : [];
  const pageSelection: DocumentSplitPageSelectionV2026R0 | undefined =
    val.page_selection == void 0
      ? void 0
      : deserializeDocumentSplitPageSelectionV2026R0(val.page_selection);
  return {
    generatedFiles: generatedFiles,
    splitDefinition: splitDefinition,
    pageSelection: pageSelection,
  } satisfies DocumentSplitOutputV2026R0;
}
