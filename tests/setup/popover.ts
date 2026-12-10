/**
 * @fileoverview jsdom 30 has no Popover API; delegated tips show hint
 * popovers. Installs the test stand-in and clears it between tests.
 *
 * @module tests/setup/popover
 * @version 1.0.0
 * @author Typeir
 * @since 0.5.0
 */

import { afterEach } from 'vitest';
import { installPopover, resetPopovers } from '../fixtures/popover';

installPopover();
afterEach(resetPopovers);
