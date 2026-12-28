import { Component, ElementRef, OnDestroy, OnInit, ViewChild, signal } from '@angular/core';
import { api } from 'dicomweb-client';
import { init as dicomImageLoaderInit, wadors } from '@cornerstonejs/dicom-image-loader';
import {
  RenderingEngine,
  Enums,
  volumeLoader,
  cache,
  getWebWorkerManager,
  type Types,
  init as csRenderInit,
} from '@cornerstonejs/core';
import {
  init as csToolsInit,
  addTool,
  ToolGroupManager,
  WindowLevelTool,
  ZoomTool,
  PanTool,
  StackScrollTool,
  LengthTool,
  Enums as csToolsEnums,
} from '@cornerstonejs/tools';

@Component({
  imports: [],
  selector: 'app-viewer',
  styleUrl: './viewer.css',
  templateUrl: './viewer.html',
})
export class Viewer implements OnInit, OnDestroy {
  @ViewChild('viewportElement', { static: true }) viewportElement!: ElementRef;
  private running = false;

  private readonly renderingEngineId = 'myRenderingEngine';
  private readonly viewportId = 'CT_STACK';
  private readonly toolGroupId = 'MY_TOOL_GROUP';
  private readonly volumeId = 'myVolume';
  private renderingEngine?: RenderingEngine;

  activeTool = signal<'WindowLevel' | 'Length'>('WindowLevel');
  activeOrientation = signal<'SAGITTAL' | 'CORONAL' | 'AXIAL'>('SAGITTAL');

  ngOnInit() {
    this.setup();
  }

  ngOnDestroy() {
    ToolGroupManager.destroyToolGroup(this.toolGroupId);

    if (this.renderingEngine) {
      this.renderingEngine.destroy();
      this.renderingEngine = undefined;
    }

    if (cache.getVolume(this.volumeId)) {
      cache.removeVolumeLoadObject(this.volumeId);
    }

    this.running = false;
  }

  async setup() {
    if (this.running) {
      return;
    }
    this.running = true;

    async function createImageIdsAndCacheMetaData({
                                                    // @ts-ignore
                                                    StudyInstanceUID,
                                                    // @ts-ignore
                                                    SeriesInstanceUID,
                                                    // @ts-ignore
                                                    SOPInstanceUID = null,
                                                    // @ts-ignore
                                                    wadoRsRoot,
                                                    // @ts-ignore
                                                    client = null,
                                                  }) {
      const SOP_INSTANCE_UID = '00080018';
      const SERIES_INSTANCE_UID = '0020000E';

      const studySearchOptions = {
        studyInstanceUID: StudyInstanceUID,
        seriesInstanceUID: SeriesInstanceUID,
      };

      const dicomClient: api.DICOMwebClient =
        client || new api.DICOMwebClient({ url: wadoRsRoot as string, singlepart: true });

      const instances = await dicomClient.retrieveSeriesMetadata(
        studySearchOptions as Parameters<api.DICOMwebClient['retrieveSeriesMetadata']>[0],
      );
      const imageIds = instances.map((instanceMetaData) => {
        const meta = instanceMetaData as Record<string, { Value?: string[] }>;
        const seriesUID = meta[SERIES_INSTANCE_UID]?.Value?.[0];
        if (!seriesUID) {
          throw new Error('Series Instance UID not found in metadata');
        }
        const sopUID = meta[SOP_INSTANCE_UID]?.Value?.[0];
        const SOPInstanceUIDToUse = SOPInstanceUID || sopUID;
        if (!SOPInstanceUIDToUse) {
          throw new Error('SOP Instance UID not found in metadata');
        }

        const prefix = 'wadors:';

        const imageId =
          prefix +
          wadoRsRoot +
          '/studies/' +
          StudyInstanceUID +
          '/series/' +
          seriesUID +
          '/instances/' +
          SOPInstanceUIDToUse +
          '/frames/1';

        wadors.metaDataManager.add(imageId, instanceMetaData as never);
        return imageId;
      });

      return imageIds;
    }

    const wasmBasePath = new URL('codecs/', document.baseURI).href;

    csRenderInit();
    csToolsInit();

    getWebWorkerManager().registerWorker(
      'dicomImageLoader',
      () =>
        new Worker(new URL('./workers/decode-image-frame', import.meta.url), {
          type: 'module',
        }),
      { maxWorkerInstances: 1 },
    );
    dicomImageLoaderInit({ maxWebWorkers: 1, wasmBasePath });

    const imageIds = await createImageIdsAndCacheMetaData({
      StudyInstanceUID: '1.3.6.1.4.1.14519.5.2.1.7009.2403.334240657131972136850343327463',
      SeriesInstanceUID: '1.3.6.1.4.1.14519.5.2.1.7009.2403.226151125820845824875394858561',
      wadoRsRoot: 'https://d14fa38qiwhyfd.cloudfront.net/dicomweb',
    });

    if (!this.running) return;

    this.renderingEngine = new RenderingEngine(this.renderingEngineId);

    const viewportInput = {
      viewportId: this.viewportId,
      type: Enums.ViewportType.ORTHOGRAPHIC,
      element: this.viewportElement.nativeElement,
      defaultOptions: {
        orientation: Enums.OrientationAxis.SAGITTAL,
      },
    };

    this.renderingEngine.enableElement(viewportInput);

    const viewport = this.renderingEngine.getViewport(this.viewportId) as Types.IVolumeViewport;

    const volume = await volumeLoader.createAndCacheVolume(this.volumeId, {
      imageIds,
    });

    (volume as any).load();

    viewport.setVolumes([{ volumeId: this.volumeId }]);
    viewport.render();

    this.setupTools();
  }

  private setupTools() {
    addTool(WindowLevelTool);
    addTool(ZoomTool);
    addTool(PanTool);
    addTool(StackScrollTool);
    addTool(LengthTool);

    const toolGroup = ToolGroupManager.createToolGroup(this.toolGroupId);
    if (!toolGroup) return;

    toolGroup.addTool(WindowLevelTool.toolName);
    toolGroup.addTool(ZoomTool.toolName);
    toolGroup.addTool(PanTool.toolName);
    toolGroup.addTool(StackScrollTool.toolName);
    toolGroup.addTool(LengthTool.toolName);

    toolGroup.setToolActive(WindowLevelTool.toolName, {
      bindings: [{ mouseButton: csToolsEnums.MouseBindings.Primary }],
    });
    toolGroup.setToolActive(ZoomTool.toolName, {
      bindings: [{ mouseButton: csToolsEnums.MouseBindings.Secondary }],
    });
    toolGroup.setToolActive(PanTool.toolName, {
      bindings: [{ mouseButton: csToolsEnums.MouseBindings.Auxiliary }],
    });
    toolGroup.setToolActive(StackScrollTool.toolName, {
      bindings: [{ mouseButton: csToolsEnums.MouseBindings.Wheel }],
    });

    toolGroup.addViewport(this.viewportId, this.renderingEngineId);
  }

  setActiveTool(toolName: 'WindowLevel' | 'Length') {
    this.activeTool.set(toolName);

    const toolGroup = ToolGroupManager.getToolGroup(this.toolGroupId);
    if (!toolGroup) return;

    const tools = [WindowLevelTool.toolName, LengthTool.toolName];
    tools.forEach((t) => toolGroup.setToolPassive(t));

    const targetTool = toolName === 'WindowLevel' ? WindowLevelTool.toolName : LengthTool.toolName;

    toolGroup.setToolActive(targetTool, {
      bindings: [{ mouseButton: csToolsEnums.MouseBindings.Primary }],
    });
  }

  changeOrientation(axis: 'SAGITTAL' | 'CORONAL' | 'AXIAL') {
    this.activeOrientation.set(axis);

    const viewport = this.renderingEngine?.getViewport(this.viewportId) as Types.IVolumeViewport;
    if (!viewport) return;

    viewport.setOrientation(Enums.OrientationAxis[axis]);
    viewport.resetCamera();
    viewport.render();
  }

  resetCamera() {
    const viewport = this.renderingEngine?.getViewport(this.viewportId) as Types.IVolumeViewport;
    if (!viewport) return;

    viewport.resetCamera();
    viewport.render();
  }
}
